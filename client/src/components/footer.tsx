function Footer() {
    return (
      <footer className="bg-orange-50 border-t py-6 mt-16">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
  
          <p>
            © {new Date().getFullYear()} MomoExpress
          </p>
  
          <p className="mt-2 sm:mt-0">
            Made with ❤️ for authentic flavors
          </p>
  
        </div>
      </footer>
    );
  }
  
  export default Footer;