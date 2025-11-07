import { Router } from 'express';
import { getProvinces } from '../../controllers/province.controller';
import { getProvinceDetail } from '../../controllers/province.controller';

const router = Router();

router.get('/', getProvinces);
router.get('/:provinceId/detail', getProvinceDetail);

export default router;
