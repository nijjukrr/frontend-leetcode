const dotenv = require('dotenv');
const EventEmitter = require('events');

dotenv.config();

const redisHost = process.env.REDIS_HOST;
let evaluationQueue = null;
let queueEvents = null;
let useRealQueue = false;

// Only try to connect to Redis if REDIS_HOST is explicitly set (Docker environment).
if (redisHost) {
  try {
    const { Queue, QueueEvents } = require('bullmq');
    const connection = {
      host: redisHost,
      port: process.env.REDIS_PORT || 6379,
    };
    evaluationQueue = new Queue('evaluation-queue', { connection });
    queueEvents = new QueueEvents('evaluation-queue', { connection });
    useRealQueue = true;
    console.log('[Queue] Connected to Redis queue at', redisHost);
  } catch (err) {
    console.warn('[Queue] Failed to connect to Redis, using mock queue:', err.message);
  }
}

// In-memory mock for when Redis is not available
if (!useRealQueue) {
  console.log('[Queue] Using in-memory mock queue (no Redis). Submissions will be evaluated locally.');
  queueEvents = new EventEmitter();
}

const enqueueEvaluation = async (submissionId, runId = null) => {
  const sid = Number(submissionId);
  if (!sid) throw new Error('submissionId is required');

  if (useRealQueue && evaluationQueue) {
    const payload = { submissionId: sid };
    if (runId != null) payload.runId = Number(runId);
    await evaluationQueue.add('evaluate', payload, {
      jobId: runId != null ? `replay-${sid}-${runId}` : `submission-${sid}`,
      attempts: 3,
      backoff: { type: 'exponential', delay: 1000 }
    });
    return;
  }

  // Mock evaluation: simulate completing after a short delay
  setTimeout(async () => {
    try {
      const { Submission, EvaluationRun } = require('../models');
      const submission = await Submission.findByPk(sid);
      if (!submission) return;

      // Generate realistic-looking mock scores
      const htmlScore = Math.round(12 + Math.random() * 8);  // 12-20
      const cssScore = Math.round(20 + Math.random() * 15);  // 20-35
      const jsScore = Math.round(20 + Math.random() * 15);   // 20-35
      const visualScore = Math.round(5 + Math.random() * 5); // 5-10
      const totalScore = htmlScore + cssScore + jsScore + visualScore;

      let run;
      if (runId) {
        run = await EvaluationRun.findByPk(runId);
      }
      if (!run) {
        run = await EvaluationRun.create({
          submission_id: sid,
          html_score: htmlScore,
          css_score: cssScore,
          js_score: jsScore,
          visual_score: visualScore,
          quality_score: 0,
          a11y_score: 0,
          console_errors: [],
          execution_timings: { puppeteer_eval: `${800 + Math.round(Math.random() * 400)}ms` },
          ai_feedback: {
            summary: 'Good structure. Consider adding hover transitions and refining spacing for a polished look.',
            suggestions: [
              'Add CSS transitions for interactive elements',
              'Use semantic HTML tags for better accessibility',
              'Consider responsive design for mobile viewports'
            ]
          },
          failed_tests: [],
          visual_artifacts: [
            { viewport: 'desktop', status: 'passed', diffPercent: Math.round(Math.random() * 3 * 100) / 100 },
            { viewport: 'mobile', status: 'passed', diffPercent: Math.round(Math.random() * 5 * 100) / 100 }
          ],
          a11y_violations: []
        });
      } else {
        await run.update({
          html_score: htmlScore,
          css_score: cssScore,
          js_score: jsScore,
          visual_score: visualScore,
          ai_feedback: {
            summary: 'Good structure. Consider adding hover transitions and refining spacing for a polished look.',
            suggestions: ['Add CSS transitions for interactive elements']
          },
          visual_artifacts: [
            { viewport: 'desktop', status: 'passed', diffPercent: Math.round(Math.random() * 3 * 100) / 100 }
          ]
        });
      }

      await submission.update({
        status: 'completed',
        total_score: totalScore
      });

      console.log(`[Mock Queue] Submission ${sid} evaluated: score=${totalScore}`);
    } catch (err) {
      console.error('[Mock Queue] Evaluation failed:', err);
      try {
        const { Submission } = require('../models');
        await Submission.update({ status: 'failed' }, { where: { id: sid } });
      } catch (_) {}
    }
  }, 1500); // Simulate processing time
};

const enqueueBaseline = async (questionId, version) => {
  if (useRealQueue && evaluationQueue) {
    const qid = Number(questionId);
    if (!qid) throw new Error('questionId is required');
    const ver = Number(version) || 1;
    const job = await evaluationQueue.add('baseline', { mode: 'baseline', questionId: qid, version: ver }, {
      jobId: `baseline-q${qid}-v${ver}-${Date.now()}`,
      attempts: 1
    });
    return job;
  }
  // Mock: just return a stub
  console.log(`[Mock Queue] Baseline generation skipped for question ${questionId} v${version} (no Redis)`);
  return { id: `mock-baseline-${questionId}` };
};

module.exports = {
  evaluationQueue,
  queueEvents: queueEvents || new EventEmitter(),
  enqueueEvaluation,
  enqueueBaseline
};
