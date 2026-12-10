import { produkSaya } from "@/data/produk";
import Image from "next/image";
import Link from "next/link";

type Params = Promise<{
    id: string;
}>
const ProdukDetail = async ({ params }: { params: Params }) => {
    const { id } = await params;
    const produk = produkSaya.find((item) => item.id == parseInt(id));
    if (!produk) return
    return (
        <div className="flex flex-col gap-4">
            <Link
                href="/produk"
                aria-label="Kembali ke halaman produk"
                className="ml-6 mt-4 flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 transition-colors hover:border-purple-700 hover:bg-purple-100"
            >
                <Image src="/images/arrow.svg" alt="" width={20} height={20} />
            </Link>
            <div className="flex flex-row justify-center gap-10">
                <Image src={produk.image} alt={produk.title}
                    width={560} height={560} className="h-140 w-140 rounded-md object-cover" />
                <div className="text-black">
                <h1 className="text-xl font-semibold">Color / Finishes</h1>

                <div className="flex flex-row gap-1 ">
                    <Image src={produk.fotpro1} alt="sepatu 1"
                        width={100} height={100} className="rounded-md border-2 py-1 px-1 border-gray-200  cursor-pointer" />
                    <Image src={produk.fotpro2} alt="sepatu 1"
                        width={100} height={100} className="rounded-md border-2 py-1 px-1 border-gray-200  cursor-pointer" />
                    <Image src={produk.fotpro3} alt="sepatu 1"
                        width={100} height={100} className="rounded-md border-2 py-1 px-1 border-gray-200 cursor-pointer" />

                </div>

                <p className="mt-6 w-full max-w-md wrap-break-word">{produk.description}</p>


                <div className="mt-5 flex gap-2 ">
                    <div className="rounded-full bg-white border border-black text-black font-semibold px-4 py-3 text-center cursor-pointer
             transition-colors hover:bg-gray-200">Pendaftaran Produk</div>
                    <div className="rounded-full bg-white border border-black text-black font-semibold px-4 py-3 text-center cursor-pointer
             transition-colors hover:bg-gray-200">Sound Sample</div>
                </div>



                </div>
            </div>
        </div>
    );
}
export default ProdukDetail;