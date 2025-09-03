export interface ItemSideMenu {
  text: string;
  icon?: string;
  switch?: boolean;
  title?: string;
  href?: string;
}

export interface SidemenuData {
  header: string;
  items: ItemSideMenu[];
}
