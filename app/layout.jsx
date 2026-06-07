import "./globals.css";

export const metadata = {
  title: "爪爪日光宠物洗护店",
  description:
    "爪爪日光宠物洗护店提供猫狗洗护、美容造型、除毛护理和预约服务。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
