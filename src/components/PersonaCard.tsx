import { Card } from '@/components/ui/card';

interface PersonaCardProps {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  imageUrl: string;
  imageAlt: string;
  portalType: string;
  onClick: (e: React.MouseEvent, portalType: string) => void;
}

export const PersonaCard = ({ 
  title, 
  subtitle, 
  description, 
  features, 
  imageUrl, 
  imageAlt,
  portalType,
  onClick
}: PersonaCardProps) => {
  return (
    <div className="group">
      <Card 
        className="glass-card p-0 overflow-hidden transition-all duration-500 hover:shadow-glow hover:scale-[1.02] cursor-pointer"
        onClick={(e) => onClick(e, portalType)}
      >
        {/* Image */}
        <div className="relative h-48 sm:h-64 overflow-hidden">
          <img 
            src={imageUrl} 
            alt={imageAlt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        </div>
        
        {/* Content */}
        <div className="p-4 sm:p-6 lg:p-8">
          <h3 className="text-lg sm:text-xl lg:text-2xl font-heading font-semibold text-primary mb-2">
            {title}
          </h3>
          <p className="text-accent text-base sm:text-lg mb-3 sm:mb-4 font-medium">
            {subtitle}
          </p>
          <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
            {description}
          </p>
          
          {/* Features */}
          <div className="flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="flex items-center space-x-1 sm:space-x-2 text-secondary-foreground"
              >
                <span className="text-accent">{feature.split(' ')[0]}</span>
                <span className="text-xs sm:text-sm">{feature.substring(feature.indexOf(' ') + 1)}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};