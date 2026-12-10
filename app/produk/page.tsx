import Link from "next/link";
import Image from "next/image";
import { produkSaya } from "../../data/produk";

const ProdukPage = () => {
  return (
    <div className="flex flex-col">
      <Image
        src="https://id.yamaha.com/id/files/FS9-banner01-pc_202411_tcm141-2339528.jpg?impolicy=resize&imwid=2000&imhei=800"
        width={2000}
        height={800}
        alt="Gitar akustik Yamaha"
        className="h-auto w-full object-cover"
      />
      <section className="mx-auto h-300 grid w-full max-w-7xl grid-cols-1 items-start gap-x-8 gap-y-12 px-6 pt-10 
      sm:grid-cols-2 lg:grid-cols-3">
        {produkSaya.map((produk) => (
          <Link
            key={produk.id}
            href={`/produk/${produk.id}`}
            className="text-black"
          >
            <Image
              src={produk.image}
              width={600}
              height={600}
              alt={produk.title}
              className="mx-auto mb-4 h-96 w-full object-contain"
            />
            <h2 className="text-xl font-semibold">{produk.title}</h2>
            <p className="mt-2 text-base leading-relaxed text-[#707072]">
              {produk.category}
            </p>
          </Link>
        ))}
      </section>
    </div>
  );
};

export default ProdukPage;
