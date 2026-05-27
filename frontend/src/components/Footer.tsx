import { Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="glass-card mt-auto border-t border-white/10 dark:border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
             <Leaf className="h-6 w-6 text-primary" />
             <span className="font-bold text-xl text-gradient">RecycleX India</span>
          </div>
          <p className="text-sm text-foreground/60">
            &copy; {new Date().getFullYear()} RecycleX India. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
