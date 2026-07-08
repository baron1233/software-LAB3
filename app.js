const express = require('express') // ใช้งาน module express
const app = express() // สร้างตัวแปร app เป็น instance ของ express
const path = require('path') // เรียกใช้งาน path module
const createError = require('http-errors') // เรียกใช้งาน http-errors module
const port = 3000 // port

// ส่วนของการใช้งาน router module ต่างๆ
const indexRouter = require('./routes/index')
const loginRouter = require('./routes/login')
const registerRouter = require('./routes/register')
const dashboardRouter = require('./routes/dashboard')

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(express.static(path.join(__dirname, 'public')))

// Middleware สำหรับตรวจจับ URL ปัจจุบัน เพื่อทำ Active Menu
app.use(function(req, res, next) {
    res.locals.currentPath = req.path;
    next();
})

// เรียกใช้งาน Router
app.use('/', indexRouter)
app.use('/login', loginRouter)
app.use('/register', registerRouter)
app.use('/me', dashboardRouter)

// ทำงานทุก request ที่เข้ามาในกรณีที่ไม่เจอหน้า (404)
app.use(function(req, res, next) {
    var err = createError(404)
    next(err)
})

// ส่วนจัดการ error
app.use(function (err, req, res, next) {
    // กำหนด response local variables
    res.locals.pageData = {
        title: 'Error Page'
    }
    res.locals.message = err.message
    res.locals.error = req.app.get('env') === 'development' ? err : {}

    // กำหนด status และ render หน้า error page
    res.status(err.status || 500)
    res.render('pages/error')
})

app.listen(port, function() {
    console.log(`Example app listening on port ${port}!`)
})