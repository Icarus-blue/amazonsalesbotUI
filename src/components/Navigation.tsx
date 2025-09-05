import React from 'react';
import { 
  Bot, 
  Video, 
  Search, 
  Link, 
  BarChart3, 
  MessageCircle,
  Menu,
  X
} from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isMobileMenuOpen: boolean;
  onMobileMenuToggle: () => void;
}

const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onTabChange,
  isMobileMenuOpen,
  onMobileMenuToggle,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'chat', label: 'AI Assistant', icon: MessageCircle },
    { id: 'youtube', label: 'YouTube Analysis', icon: Video },
    { id: 'search', label: 'Product Search', icon: Search },
    { id: 'shorten', label: 'URL Shortener', icon: Link },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={onMobileMenuToggle}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg"
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-40 w-64 bg-gradient-to-b from-purple-900 to-purple-800 
        transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 
        transition-transform duration-300 ease-in-out
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center p-6 border-b border-purple-700">
            <Bot className="text-white mr-3" size={32} />
            <div>
              <h1 className="text-xl font-bold text-white">VPREME</h1>
              <p className="text-purple-200 text-sm">Sales Assistant</p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    if (window.innerWidth < 1024) {
                      onMobileMenuToggle();
                    }
                  }}
                  className={`
                    w-full flex items-center px-4 py-3 rounded-lg text-left transition-all duration-200
                    ${isActive 
                      ? 'bg-white text-purple-900 shadow-lg transform scale-105' 
                      : 'text-purple-100 hover:bg-purple-700 hover:text-white'
                    }
                  `}
                >
                  <Icon size={20} className="mr-3" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-purple-700">
            <div className="flex items-center justify-center">
              <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
              <span className="text-purple-200 text-sm">Backend Connected</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black bg-opacity-50"
          onClick={onMobileMenuToggle}
        />
      )}
    </>
  );
};

export default Navigation;