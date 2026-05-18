interface Props { tags: string[] }

export default function Tags({ tags }: Props) {
  return (
    <div className="flex gap-2 flex-wrap mt-4">
      {tags.map((tag) => (
        <span key={tag} className="bg-[rgba(26,108,240,0.08)] border border-[rgba(26,108,240,0.20)] text-accent text-[14px] px-3.5 py-1 rounded-full font-mono">
          {tag}
        </span>
      ))}
    </div>
  )
}
