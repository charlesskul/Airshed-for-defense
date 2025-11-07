import { Router } from 'express';
import { getRegionalOverview, getLocationHistorical, getLocationLatest } from '../../controllers/airQuality.controller';
import { getProvinces, getProvinceDetail } from '../../controllers/province.controller';

const router = Router();

// Air Quality Routes
router.get('/air-quality/regional-overview', getRegionalOverview);
router.get('/dashboard/regional-overview', getRegionalOverview); // Keep old route for compatibility
router.get('/locations/:locationId/air-quality/latest', getLocationLatest);
router.get('/locations/:locationId/air-quality/historical', getLocationHistorical);

// Province Routes
router.get('/provinces', getProvinces);
router.get('/provinces/:provinceId/detail', getProvinceDetail);

export default router;
