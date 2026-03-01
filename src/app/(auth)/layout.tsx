export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-gradient-to-br from-purple-600 to-blue-600 p-4">
      {children}
    </div>
  );
}
