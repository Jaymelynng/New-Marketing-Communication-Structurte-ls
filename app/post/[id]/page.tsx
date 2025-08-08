import PostTabs, { type PostDetailData } from "./post-tabs"
import { getPostById } from "@/lib/mock-data"

export default function Page({ params }: { params: { id: string } }) {
  const post = getPostById(params.id) as unknown as PostDetailData
  return <PostTabs post={post} />
}
