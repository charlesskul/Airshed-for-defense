import { Router } from 'express';
import { getRegionalOverview, getLocationHistorical, getLocationLatest } from '../../controllers/airQuality.controller';

const router = Router();

router.get('/dashboard/regional-overview', getRegionalOverview);
router.get('/locations/:locationId/air-quality/latest', getLocationLatest);
router.get('/locations/:locationId/air-quality/historical', getLocationHistorical);

export default router;
