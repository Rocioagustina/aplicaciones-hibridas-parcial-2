import userRouter from "./userRouter.js";
import concertRouter from "./concertRouter.js";
import bandRouter from "./bandRouter.js";

const routerAPI = (app) => {
  app.use("/api/users", userRouter);
  app.use("/api/concerts", concertRouter);
  app.use("/api/bands", bandRouter);
};

export default routerAPI;
