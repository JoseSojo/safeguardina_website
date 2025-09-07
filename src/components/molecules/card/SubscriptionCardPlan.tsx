import React from 'react';
import { Crown } from 'lucide-react';
import Button from '../../atoms/button/button.atom';

interface SubscriptionCardProps {
  plan: {
    name: string;
    price: number;
    interval: 'month' | 'year' | `trial`;
    features: string[];
    isCurrentPlan?: boolean;
    isPopular?: boolean;
    color: 'primary' | 'secondary' | 'accent';
  };
  onSelect?: () => void;
}

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({ plan, onSelect }) => {
  const colorClasses = {
    primary: 'border-primary bg-primary/5',
    secondary: 'border-secondary bg-secondary/5',
    accent: 'border-accent bg-accent/5',
  };

  const badgeClasses = {
    primary: 'badge-primary',
    secondary: 'badge-secondary',
    accent: 'badge-accent',
  };

  return (
    <div className={`card bg-base-100 shadow-lg border-2 ${plan.isPopular ? colorClasses[plan.color] : 'border-base-300'} hover:shadow-xl transition-all duration-300`}>
      <div className="card-body">
        {plan.isPopular && (
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <span className={`badge ${badgeClasses[plan.color]} badge-lg`}>Most Popular</span>
          </div>
        )}
        
        <div className="text-center mb-6">
          <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-${plan.color}/10 flex items-center justify-center`}>
            <Crown className={`w-8 h-8 text-${plan.color}`} />
          </div>
          <h3 className="text-2xl font-bold">{plan.name}</h3>
          <div className="mt-4">
            <span className="text-4xl font-bold">${plan.price}</span>
            <span className="text-base-content/70">/{plan.interval}</span>
          </div>
        </div>

        <ul className="space-y-3 mb-6">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full bg-${plan.color}/20 flex items-center justify-center`}>
                <div className={`w-2 h-2 rounded-full bg-${plan.color}`}></div>
              </div>
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        <Button
          fullWidth
          onClick={onSelect}
          disabled={plan.isCurrentPlan}
        >
          {plan.isCurrentPlan ? 'Current Plan' : 'Choose Plan'}
        </Button>
      </div>
    </div>
  );
};