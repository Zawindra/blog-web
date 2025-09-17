const Footer = () => {
  return (
    <footer className="bg-gray-100 text-center py-4 mt-12 border-t">
      <p className="text-gray-600 text-sm">
        © {new Date().getFullYear()} MyBlog. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
