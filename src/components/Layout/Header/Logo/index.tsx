
import Link from "next/link";

const Logo: React.FC = () => {
  return (
    <Link href="/">
      <h1 className="flex m-0 text-white/75 items-center text-2xl font-bold dark:text-white">
        <img
          style={{ maxHeight: '40px', maxWidth: '80px' }}
          alt="Loading..."
          src="/images/main/logo.png"
          className="product-thumbnail" // optional margin to space out text
        />
        پیشرو انرژی بهار
      </h1>
    </Link>
  );
};

export default Logo;
