// removed local useState as we will use AppContext state
import { Star, Clock, Users, Heart } from 'lucide-react';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Link } from 'react-router';
import { Button } from './ui/button';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

interface CourseCardProps {
  id: string;
  image: string;
  title: string;
  instructor: string;
  rating: number;
  students: number;
  duration: string;
  price: string;
  level: string;
  category: string;
}

export function CourseCard({ 
  id,
  image, 
  title, 
  instructor, 
  rating, 
  students, 
  duration, 
  price, 
  level,
  category 
}: CourseCardProps) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, isInCart } = useApp();
  const isWishlist = isInWishlist(id);
  const inCart = isInCart(id);

  const courseInfo = { id, image, title, instructor, rating, students, duration, price, level, category };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inCart) {
      toast.error('Already in cart');
    } else {
      addToCart(courseInfo);
      toast.success('Added to cart');
    }
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isWishlist) {
      removeFromWishlist(id);
      toast.success('Removed from wishlist');
    } else {
      addToWishlist(courseInfo);
      toast.success('Added to wishlist');
    }
  };

  // Generate stars based on rating
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />);
      } else if (i === fullStars && hasHalfStar) {
        // Simplified half star by just using a lighter fill or coloring half.
        // For standard lucide-react we will just use a lighter yellow text, no fill for half to keep it simple, or full if rating >= 4.5
        stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />);
      } else {
        stars.push(<Star key={i} className="w-4 h-4 text-gray-300" />);
      }
    }
    return stars;
  };

  return (
    <TooltipProvider delayDuration={300}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Link to={`/course/${id}`} className="group cursor-pointer bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-2xl active:scale-[0.98] transition-all duration-300 hover:-translate-y-1 block relative">
            {/* Image */}
            <div className="relative overflow-hidden aspect-video">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
        />
        <Badge className="absolute top-3 right-3 bg-white text-gray-900 hover:bg-white shadow-sm">
          {category}
        </Badge>
        <button 
          onClick={handleToggleWishlist}
          className="absolute top-3 left-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm transition-all duration-300 hover:scale-110 active:scale-90 z-10"
        >
          <Heart className={`w-4 h-4 transition-all duration-300 ${isWishlist ? 'fill-red-500 text-red-500 scale-110' : 'text-gray-400 hover:text-red-500'}`} />
        </button>

        {/* Hover Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 z-20">
          <Button 
            onClick={handleAddToCart}
            className="bg-blue-600 hover:bg-blue-700 text-white transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
            disabled={inCart}
          >
            {inCart ? 'In Cart' : 'Add to Cart'}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="outline" className="text-xs">
            {level}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <Clock className="w-4 h-4" />
            <span>{duration}</span>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        
        <p className="text-sm text-gray-600 mb-3">{instructor}</p>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <div className="flex items-center">
                {renderStars()}
              </div>
              <span className="text-sm font-semibold ml-1">{rating}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <Users className="w-4 h-4" />
              <span>{students.toLocaleString()}</span>
            </div>
          </div>
          <div className="text-xl font-bold text-blue-600">{price}</div>
        </div>
      </div>
          </Link>
        </TooltipTrigger>
        <TooltipContent side="right" align="start" className="w-64 p-4 hidden md:block z-50">
          <h4 className="font-bold text-lg mb-2">{title}</h4>
          <p className="text-sm text-gray-500 mb-3 line-clamp-2">Learn from {instructor} in this comprehensive {duration} course.</p>
          <div className="flex items-center gap-4 text-sm font-medium mb-4">
             <div className="flex text-yellow-500 items-center gap-1"><Star className="w-4 h-4 fill-current"/>{rating}</div>
             <div className="flex text-gray-500 items-center gap-1"><Clock className="w-4 h-4"/>{duration}</div>
          </div>
          <Button onClick={handleAddToCart} className="w-full">Add to Cart</Button>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
