import Link from "next/link";
import { type ReactNode } from "react";

interface CategoryItemProps {
  children: ReactNode;
  title: string;
  href: string;
}

const CategoryItem = ({ title, children, href }: CategoryItemProps) => {
  return (
    <Link href={href}>
      <div className="group flex flex-col items-center gap-3 p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 cursor-pointer">
        <div className="p-3 rounded-xl bg-blue-50 dark:bg-gray-700 group-hover:bg-blue-100 dark:group-hover:bg-gray-600 transition-colors">
          {children}
        </div>
        <h3 className="font-semibold text-sm text-gray-800 dark:text-gray-200 text-center group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
      </div>
    </Link>
  );
};

export default CategoryItem;
