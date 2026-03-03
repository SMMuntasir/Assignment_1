
//1
TypeScript এ Interface এবং Type এর পার্থক্য

দুটিই ডেটার গঠন  নির্ধারণ করতে ব্যবহার করা হয়, তবে এদের মধ্যে কিছু গুরুত্বপূর্ণ পার্থক্য আছে।

Interface

মূলত object এর structure নির্ধারণ করতে ব্যবহার হয়

extends ব্যবহার করে অন্য interface থেকে extend করা যায়

Declaration merging সাপোর্ট করে 

OOP বা class-based design এ বেশি ব্যবহার করা হয়


Type

Interface এর তুলনায় বেশি flexible

Primitive, union, tuple, intersection ইত্যাদি represent করতে পারে

Declaration merging সাপোর্ট করে না

& intersection ব্যবহার করে extend করা হয়

//2

TypeScript এ any, unknown, এবং never এর পার্থক্য


ANY

Type checking বন্ধ করে দেয়
যেকোনো ধরনের মান assign করা যায়
নিরাপদ নয় 


UNKNOWN

any এর তুলনায় বেশি নিরাপদ 
ব্যবহার করার আগে টাইপ চেক করতে হয়
সরাসরি কোনো অপারেশন করা যায় না, আগে নিশ্চিত হতে হয় যে এটি কোন টাইপ



NEVER

এমন মান বোঝায় যা কখনোই ঘটবে না
সাধারণত ব্যবহার হয়ঃ
    এমন function এ যা কখনো return করে না
    Exhaustive check (সব condition কভার হয়েছে কিনা তা যাচাই)
