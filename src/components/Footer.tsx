export function Footer() {
  const currentYear = new Date().getFullYear();
  return <footer className="bg-secondary/30 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <a href="#hero" className="text-xl font-bold">
              Hassen<span className="text-blue-500">.</span>
            </a>
          </div>
          <div className="text-center md:text-right text-sm text-muted-foreground">
            <p>© {currentYear} Hassen Mejri. All rights reserved.</p>
            {/* <p className="mt-1">Software Engineer based in Berlin, Germany</p> */}
          </div>
        </div>
      </div>
    </footer>;
}