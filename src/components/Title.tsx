interface TitleProps {
    title: string
}

const Title = ({ title }: TitleProps) => {
    return (
        <div className="flex flex-col items-center mb-8">
            <h1 className="uppercase font-extrabold text-3xl text-white tracking-wider text-center">
                {title}
            </h1>
            <div className="mt-2 h-1 w-16 rounded-full bg-accent" />
        </div>
    )
}

export default Title