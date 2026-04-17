import "./globals.css";

export const metadata = {
  title: "Dify 培训问卷",
  description: "面向 Dify 内部培训的匿名预习问卷。"
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
