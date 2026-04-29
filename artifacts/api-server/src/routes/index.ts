import { Router, type IRouter } from "express";
import healthRouter from "./health";
import downloadSourceRouter from "./download-source";

const router: IRouter = Router();

router.use(healthRouter);
router.use(downloadSourceRouter);

export default router;
