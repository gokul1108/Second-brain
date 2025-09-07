import { Tweet } from "react-tweet";
import { DeleteIcon } from "../icons/DeleteIcon"
import { DocumentIcon } from "../icons/DocumentIcon"
import { ShareIcon } from "../icons/ShareIcon"
import YouTubeEmbed from "./YouTubeEmbed";

type CardProps = {
    title: string;
}

export const Card = (props: CardProps)=>{
    return <div className="bg-white rounded-lg shadow-sm outline-slate-200 max-w-96 p-10 border-b-slate-300">
        <div className="flex justify-between items-center">
            <div className="flex justify-center items-center text-gray-400  ">
                <DocumentIcon size="md" />
                <span className="ml-2 font-medium  text-gray-800 text-md">{props.title}</span>
            </div>
            
            <div>
                <div className="flex justify-center items-center gap-x-4 text-gray-400">
                    <ShareIcon size="md" />
                    <DeleteIcon size="md"/>
                </div>
            </div>
        </div>
        <div className="pt-4">
            <YouTubeEmbed url="https://www.youtube.com/watch?v=FD1hqvhIVXY" />
        </div>

        <div className="">
            <Tweet id="1964647646729298054" />
        </div>
    </div>
}