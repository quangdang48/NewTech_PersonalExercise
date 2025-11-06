import express from "express";
import HomeController from "../controller/homecontroller.js";

let router = express.Router();

let initWebRoutes = (app) => {

    // ✅ Cách 1: route trực tiếp
    router.get('/', (req, res) => {
        return res.send('Nguyen Hữu Trung');
    });

    // ✅ Cách 2: gọi controller
    router.get('/home', HomeController.getHomePage);
    router.get('/about', HomeController.getAboutPage);
    router.get('/crud', HomeController.getCRUD);
    router.post('/post-crud', HomeController.postCRUD);
    router.get('/get-crud', HomeController.getFindAllCrud);
    router.get('/edit-crud', HomeController.getEditCRUD);
    router.post('/put-crud', HomeController.putCRUD);
    router.get('/delete-crud', HomeController.deleteCRUD);

    return app.use("/", router);
};

export default initWebRoutes;
