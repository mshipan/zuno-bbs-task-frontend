import Link from "next/link";

type NavLinkProps = {
  mobile?: boolean;
};

const NavLinks = ({ mobile }: NavLinkProps) => {
  const links = [
    { href: "/", label: "Home" },
    { href: "/pages", label: "Pages" },
    { href: "/features", label: "Features" },
  ];

  return (
    <nav
      className={`${
        mobile ? "flex flex-col space-y-2" : "flex space-x-6"
      } text-primary font-medium`}
    >
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="px-3 py-1 hover:bg-secondary transition rounded-md"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
};

export default NavLinks;
