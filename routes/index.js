const express = require("express");
const router = express.Router();

router.get("/", function (req, res, next) {
  res.locals.pageData = {
    title: "Tanawat pornsakda",
    // เพิ่มตัวแปร studentName และใส่คลาส fs-1 (ขนาดใหญ่ที่สุด) เพื่อปรับขนาดตัวอักษรตามใบงาน
    studentName: '<span class="fs-1 text-primary">Tanawat Pornsakda</span>'
  };
  res.render("pages/index");
});

module.exports = router;