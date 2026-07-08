const express = require("express");
const router = express.Router();
const { validation } = require("../validator/users");

router
  .route("/")
  .all((req, res, next) => {
    // ตัวแปรที่กำหนดด้วย res.locals คือค่าจะส่งไปใช้งานใน template
    res.locals.pageData = {
      title: "Login Page",
    };
    // ค่าที่จะไปใช้งาน ฟอร์ม ใน template
    res.locals.user = {
      email: "",
      password: "",
    };
    // กำหนดหน้าที่ render กรณี error ไม่ผ่านการตรวจสอบข้อมูล
    req.renderPage = "pages/login";
    next();
  })
  .get((req, res, next) => {
    res.render("pages/login");
  })
  .post(validation(), (req, res, next) => {
    // ดึงค่าที่กรอกมาจากฟอร์มหน้าเว็บ (ผ่าน name="email" และ name="password")
    const { email, password } = req.body;

    // ตรวจสอบเงื่อนไข Login: ชื่อ "bank" และ รหัสผ่าน "12345"
    if (email === "bank" && password === "12345") {
        // ผ่านการตรวจสอบ และเงื่อนไขถูกต้อง -> ลิ้งค์ไปหน้า /me
        res.redirect("/me");
    } else {
        // กรณีที่รหัสไม่ถูกต้อง (เก็บข้อมูลเก่าไว้ในฟอร์ม และแสดงข้อความแจ้งเตือน)
        res.locals.user = { email, password };
        res.render("pages/login", { 
            error: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" 
        });
    }
  });

module.exports = router;