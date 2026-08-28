export const menu = {
 Breakfast:["Idly","Vada","Poori","Upma","Dosa","Sambar","Coconut Chutney"],
 Lunch:["Steamed Rice","Dal","Sambar","Rasam","Vegetable Curry","Fry","Curd","Pickle"],
 Snacks:["Mirchi Bajji","Pakoda","Samosa","Punugulu"],
 Sweets:["Gulab Jamun","Bobbatlu","Laddu","Payasam"],
 "Non-Veg":["Chicken Curry","Chicken Fry","Mutton Curry","Fish Fry","Chicken Biryani"],
} as const;
export type MenuCategory = keyof typeof menu;
