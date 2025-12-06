import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
  standalone: false
})
export class ProductsComponent {
  products = [
    {
      id: 1,
      name: 'Fresh Leafy Greens',
      category: 'Vegetables',
      description: 'Organic kale, spinach, lettuce, and arugula',
      price: '₱250',
      image: '🥬',
      featured: true
    },
    {
      id: 2,
      name: 'Root Vegetables',
      category: 'Vegetables',
      description: 'Carrots, potatoes, beets, and radishes',
      price: '₱180',
      image: '🥕',
      featured: true
    },
    {
      id: 3,
      name: 'Fresh Tomatoes',
      category: 'Vegetables',
      description: 'Roma, cherry, and heirloom varieties',
      price: '₱200',
      image: '🍅',
      featured: true
    },
    {
      id: 4,
      name: 'Organic Herbs',
      category: 'Herbs',
      description: 'Basil, cilantro, parsley, and mint',
      price: '₱150',
      image: '🌿',
      featured: false
    },
    {
      id: 5,
      name: 'Fresh Berries',
      category: 'Fruits',
      description: 'Strawberries, blueberries, and raspberries',
      price: '₱350',
      image: '🫐',
      featured: false
    },
    {
      id: 6,
      name: 'Organic Milk',
      category: 'Dairy',
      description: 'Fresh organic milk from grass-fed cows',
      price: '₱280',
      image: '🥛',
      featured: false
    }
  ];

  services = [
    {
      title: 'Subscription Box',
      description: 'Weekly or monthly delivery of fresh organic produce',
      icon: '📦'
    },
    {
      title: 'Custom Orders',
      description: 'Request specific items and we\'ll source them for you',
      icon: '🎯'
    },
    {
      title: 'Farm Tours',
      description: 'Visit our partner farms and see how we grow',
      icon: '🚜'
    },
    {
      title: 'Consultation',
      description: 'Nutrition and organic farming advice from our experts',
      icon: '💬'
    }
  ];
}

