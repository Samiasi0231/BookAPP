export interface NavItemProps {
  icon: React.ElementType;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

export interface SidebarProps {
  activeItem: string;
  setActiveItem: (id: string) => void;
  isMobile: boolean;
  onClose: () => void;
}

