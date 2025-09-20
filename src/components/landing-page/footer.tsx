const Footer = () => {
  const date = new Date();
  return (
    <footer className="border-t border-border/10 pt-10 text-gray-400">
      <div className="flex flex-col md:flex-row md:justify-between items-center">
        <div className="space-x-10 mb-5">
          <a href="#" className="hover:text-white text-sm">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white text-sm">
            Terms of Conditions
          </a>
        </div>
        <span className="text-sm">© {date.getFullYear()} Exideus • All rights reserved</span>
      </div>
    </footer>
  );
};

export default Footer;
