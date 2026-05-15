import './globals.css';

export const metadata = {
  title: 'Vinhome Hải Vân Bay – Vin Làng Vân Đà Nẵng | Siêu Dự Án 512ha',
  description: 'Vinhome Hải Vân Bay – Siêu dự án nghỉ dưỡng 512ha tại Làng Vân, Đà Nẵng với vốn đầu tư 44.000 tỷ đồng. Đăng ký tư vấn ngay!',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
