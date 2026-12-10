'use server';

import Album from "@/data/Album.json";
import Link from "next/link";
import AnimatedItem from "../../AnimatedItem";

type AlbumData = {
  id: number;
  webp_src: string;
  link: string;
};

const albumEntries = Object.entries(Album) as [string, AlbumData][];

const AlbumList =  async () => {
    return (
        <ul className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-5 justify-between gap-0 p-0">
            {albumEntries.map(([title, album]) => (
              <AnimatedItem key={album.id}>
                <li key={album.id}>
                  <Link href={`${album.link}`} target="_blank">
                    <div
                      className="aspect-square w-full bg-[#242424] bg-cover bg-center bg-no-repeat transition delay-150 duration-300 ease-in-out hover:scale-90"
                      id={`album-${album.id}`}
                      role="img"
                    aria-label={title}
                    style={{
                      backgroundImage: `url(/images/compilation_album/${album.webp_src})`,
                    }}
                  />
                </Link>
              </li>
              </AnimatedItem>
            ))}
        </ul>
    )
}

export default AlbumList;