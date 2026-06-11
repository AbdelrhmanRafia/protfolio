const nodemailer = require("nodemailer");

const html = (otp, resetUrl) => {
  return `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>تأكيد الحساب - مسابقة ACS</title>
    <style>
      body,
      table,
      td,
      a {
        text-decoration: none;
        -webkit-text-size-adjust: 100%;
        -ms-text-size-adjust: 100%;
      }
      table,
      td {
        mso-table-lspace: 0pt;
        mso-table-rspace: 0pt;
      }
      img {
        -ms-interpolation-mode: bicubic;
        border: 0;
        height: auto;
        line-height: 100%;
        outline: none;
      }
      body {
        font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
        background-color: #f4f6f8;
        margin: 0;
        padding: 0;
        width: 100% !important;
        direction: rtl;
        text-align: right;
      }
      .email-container {
        max-width: 600px;
        margin: 0 auto;
        background-color: #ffffff;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
      }
      .header {
        background-color: #1e3a8a;
        padding: 30px;
        text-align: center;
        color: #ffffff;
      }
      .header h1 {
        margin: 0;
        font-size: 24px;
        font-weight: bold;
        letter-spacing: 1px;
      }
      .content {
        padding: 40px 30px;
        color: #333333;
        line-height: 1.8;
      }
      .content p {
        margin: 0 0 20px 0;
        font-size: 16px;
      }
      .button-container {
        text-align: center;
        margin: 30px 0;
      }
      .verify-button {
        background-color: #2563eb;
        color: #ffffff !important;
        padding: 14px 35px;
        text-decoration: none;
        font-weight: bold;
        border-radius: 6px;
        font-size: 16px;
        display: inline-block;
        box-shadow: 0 4px 6px rgba(37, 99, 235, 0.2);
      }
      .otp-fallback {
        background-color: #f8fafc;
        border-radius: 6px;
        padding: 15px;
        text-align: center;
        margin: 25px 0;
        border: 1px dashed #cbd5e1;
      }
      .otp-code {
        font-size: 32px;
        font-weight: 700;
        letter-spacing: 6px;
        color: #1e293b;
        margin: 0;
        direction: ltr;
        display: inline-block;
      }
      .footer {
        background-color: #f9fafb;
        padding: 25px;
        text-align: center;
        font-size: 13px;
        color: #6b7280;
        border-top: 1px solid #e5e7eb;
      }
    </style>
  </head>
  <body>
    <table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#f4f6f8">
      <tr>
        <td style="padding: 40px 10px" align="center">
          <table class="email-container" width="100%" border="0" cellspacing="0" cellpadding="0">
            <tr>
              <td class="header">
                <h1>مسابقة ACS</h1>
               </td>
            </tr>
            <tr>
              <td class="content">
                <p>مرحباً بك،</p>
                <p>
                  شكرًا لتسجيلك في <strong>مسابقة ACS</strong>. يرجى الضغط على
                  الزر أدناه لتأكيد حسابك وإكمال عملية التحقق بنجاح:
                </p>
                <table class="button-container" width="100%" border="0" cellspacing="0" cellpadding="0">
                  <tr>
                    <td align="center">
                      <a href="${resetUrl}" target="_blank" class="verify-button">تأكيد الحساب والانضمام</a>
                    </td>
                  </tr>
                </table>
                <p>
                  إذا لم يعمل الزر معك، يمكنك نسخ رمز التحقق (OTP) التالي
                  وإدخاله يدوياً في صفحة التسجيل:
                </p>
                <div class="otp-fallback">
                  <p class="otp-code">${otp}</p>
                </div>
                <p style="font-size: 14px; color: #ef4444; font-weight: 500">
                  ملاحظة: هذا الرمز صالح لمدة 20 دقائق فقط لدواعي الأمان. إذا لم تقم بطلب هذا الرمز، يرجى تجاهل هذا البريد الإلكتروني.
                </p>
                <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 25px 0;" />
                <p style="font-size: 14px; color: #4b5563; margin-bottom: 0">
                  بالتوفيق لك في المسابقة،<br /><strong>فريق تنظيم مسابقة ACS</strong>
                </p>
               </td>
            </tr>
            <tr>
              <td class="footer">
                <p>جميع الحقوق محفوظة &copy; 2026 مسابقة ACS.</p>
                <p>لقد استلمت هذا البريد الإلكتروني لأنك قمت بالتسجيل في منصتنا.</p>
               </td>
            </tr>
          </table>
         </td>
       </tr>
    </table>
  </body>
</html>`;
};

const text = (otp, resetUrl) => {
  return `مرحباً بك،

شكرًا لتسجيلك في مسابقة ACS. يرجى استخدام رمز التحقق (OTP) التالي لتأكيد حسابك وإكمال عملية التحقق بنجاح:

رمز التحقق: ${otp}

يمكنك أيضاً استخدام الرابط التالي لتأكيد حسابك:
${resetUrl}

ملاحظة: هذا الرمز والرابط صالحان لمدة 20 دقائق فقط لدواعي الأمان. إذا لم تقم بطلب هذا الرمز، يرجى تجاهل هذا البريد الإلكتروني.

بالتوفيق لك في المسابقة،
فريق تنظيم مسابقة ACS`;
};

class Email {
  constructor(user, otp, resetUrl) {
    this.from = `"مسابقة ACS" <${process.env.EMAIL_FROM}>`;
    this.to = user.email;
    this.user = user;
    this.otp = otp;
    this.resetUrl = resetUrl;
  }

  createTransporter() {
    // إعدادات Brevo (Sendinblue) الصحيحة
    const transporter = nodemailer.createTransport({
      host: "smtp-relay.brevo.com",
      port: 587,
      secure: false, // false لـ port 587 (STARTTLS)
      auth: {
        user: process.env.BREVO_SMTP_USER, // بريدك الإلكتروني المسجل في Brevo
        pass: process.env.BREVO_SMTP_KEY, // مفتاح SMTP من Brevo
      },
    });
    return transporter;
  }

  async sendOtp() {
    try {
      const transporter = this.createTransporter();

      // التحقق من وجود الاتصال (اختياري)
      await transporter.verify();
      console.log("✅ الاتصال بـ Brevo ناجح");

      // إرسال البريد
      const info = await transporter.sendMail({
        from: this.from,
        to: this.to,
        subject: "تأكيد حسابك في مسابقة ACS",
        text: text(this.otp, this.resetUrl),
        html: html(this.otp, this.resetUrl),
      });

      console.log("✅ تم إرسال البريد بنجاح:", info);
      return info;
    } catch (error) {
      console.error("❌ فشل إرسال البريد:", error);
      throw new Error(`فشل إرسال البريد: ${error.message}`);
    }
  }
}

module.exports = Email;
