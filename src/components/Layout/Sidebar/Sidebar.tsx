import Link from 'next/link';

const Sidebar = () => (
  <div className="w-64 h-full bg-gray-800 text-white mt-20" style={{height:'500px'}}>
    <ul>
      <li>
        <Link href="/admin/products">Products</Link>
      </li>
      <li>
        <Link href="/admin/categories">Categories</Link>
      </li>
      {/* Add more links as needed */}
    </ul>
  </div>
);

export default Sidebar;
