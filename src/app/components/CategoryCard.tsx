import { LucideIcon } from 'lucide-react';
import { Link } from 'react-router';

interface CategoryCardProps {
  icon: LucideIcon;
  title: string;
  courseCount: number;
  color: string;
  categoryId: string;
}

export function CategoryCard({ icon: Icon, title, courseCount, color, categoryId }: CategoryCardProps) {
  return (
    <Link to={`/courses?category=${categoryId}`} className="group cursor-pointer bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl active:scale-[0.98] transition-all duration-300 hover:-translate-y-1 block">
      <div className={`w-14 h-14 rounded-lg ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{courseCount.toLocaleString()} courses</p>
    </Link>
  );
}
