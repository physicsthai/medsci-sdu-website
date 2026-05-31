import { Router, type IRouter } from "express";
import healthRouter from "./health";
import downloadSourceRouter from "./download-source";
import videoRouter from "./video";

const router: IRouter = Router();

router.use(healthRouter);
router.use(downloadSourceRouter);
router.use(videoRouter);

export default router;
