import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full bg-white">
      <div className="">
      <Image
        src="https://id.yamaha.com/id/files/1208ag_pc_size_banner_tcm141-1736203.jpg?impolicy=resize&imwid=2000&imhei=800"
        width={2000}
        height={800}
        alt="Gitar"
        className="h-auto w-full object-cover"
      />
      </div>
    </div>
  );
}
