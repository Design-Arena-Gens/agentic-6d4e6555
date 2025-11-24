export const metadata = {
  title: "??? ???? ????????",
  description: "????? SVG ???? ???? ???? ???????? ?? ???? ???? ???",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{
        margin: 0,
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, Apple Color Emoji, Segoe UI Emoji',
        background: 'linear-gradient(180deg, #eceff4 0%, #e5e9f0 35%, #d8dee9 100%)'
      }}>
        {children}
      </body>
    </html>
  );
}
