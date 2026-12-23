import express from 'express';
import { authorize, protect } from '../middleware/auth.js';
import Customer from '../models/Customer.js';
import Deal from '../models/Deal.js';
import Lead from '../models/Lead.js';
import Task from '../models/Task.js';

const router = express.Router();
router.use(protect);
router.use(authorize('Admin', 'Sales Manager'));

// GET /api/reports/overview
router.get('/overview', async (_req, res, next) => {
  try {
    const [leadCount, customerCount, deals, pendingTasks] = await Promise.all([
      Lead.countDocuments(),
      Customer.countDocuments(),
      Deal.find(),
      Task.countDocuments({ status: { $ne: 'Completed' } }),
    ]);

    const totalRevenue = deals
      .filter((d) => d.stage === 'Won')
      .reduce((sum, d) => sum + d.value, 0);

    const pipelineValue = deals
      .filter((d) => d.stage !== 'Lost')
      .reduce((sum, d) => sum + d.value, 0);

    const closedCount = deals.filter((d) => d.stage === 'Won' || d.stage === 'Lost').length;
    const wonCount = deals.filter((d) => d.stage === 'Won').length;
    const conversionRate = closedCount > 0 ? Number(((wonCount / closedCount) * 100).toFixed(1)) : 0;

    res.json({
      success: true,
      data: {
        leadCount,
        customerCount,
        pendingTasks,
        totalRevenue,
        pipelineValue,
        conversionRate,
      },
    });
  } catch (err) {
    next(err);
  }
});

export default router;
