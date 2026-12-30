export default function PagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-full flex flex-col max-w-[97.5%] pt-32 xl:max-w-xl mx-auto">
      {children}
    </div>
  );
}