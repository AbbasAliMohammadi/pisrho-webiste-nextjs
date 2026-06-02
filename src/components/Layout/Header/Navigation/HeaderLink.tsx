"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeaderItem } from "../../../../types/menu";

const HeaderLink: React.FC<{ item: HeaderItem }> = ({ item }) => {
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const [submenuItems, setSubmenuItems] = useState(item.submenu || []);
  const path = usePathname();
  const [isActive, setIsActive] = useState(false);

  // Determine active state
  useEffect(() => {
    const isLinkActive =
      path === item.href ||
      submenuItems.some((subItem) => path === subItem.href);
    setIsActive(!!isLinkActive);
  }, [path, item.href, submenuItems]);

  // Fetch submenu dynamically for "انتشارات"
  useEffect(() => {
    const fetchSubmenu = async () => {
      if (item.label === "انتشارات") {
        try {
          const res = await fetch("/api/publicationCategory");
          const data = await res.json();
          setSubmenuItems(
            data.map((cat: any) => ({
              label: cat.name,
              href: `/publications/${cat.id}`,
            }))
          );
        } catch (err) {
          console.error("Failed to load submenu:", err);
        }
      }
    };
    fetchSubmenu();
  }, [item.label]);

  const handleMouseEnter = () => {
    if (submenuItems.length) {
      setSubmenuOpen(true);
    }
  };

  const handleMouseLeave = () => {
    setSubmenuOpen(false);
  };

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {submenuItems.length > 0 ? (
        // Non-clickable parent
        <span
          className={`text-lg flex items-center gap-1 capitalize cursor-default relative ${
            isActive
              ? "text-white/90 after:absolute after:w-8 after:h-1 after:bg-white after:rounded-full after:-bottom-1"
              : "text-white/70"
          }`}
        >
          {item.label}
         
        </span>
      ) : (
        // Clickable only if no submenu
        <Link
          href={item.href}
          className={`text-lg flex items-center gap-1 hover:text-white/90 capitalize relative ${
            isActive
              ? "text-white/90 after:absolute after:w-8 after:h-1 after:bg-white after:rounded-full after:-bottom-1"
              : "text-white/70"
          }`}
        >
          {item.label}
        </Link>
      )}

      {/* Submenu */}
      {submenuOpen && submenuItems.length > 0 && (
        <div
          className="absolute py-2 left-0  w-60 bg-white dark:bg-darklight dark:text-white shadow-lg rounded-lg z-50"
          data-aos="fade-up"
          data-aos-duration="500"
        >
          {submenuItems.map((subItem, index) => {
            const isSubItemActive = path === subItem.href;
            return (
              <Link
                key={index}
                href={subItem.href}
                className={`block px-4 py-2 text-black dark:text-white hover:bg-[#1c2e5b] hover:text-white`}
              >
                {subItem.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default HeaderLink;
