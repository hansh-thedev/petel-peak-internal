const textVariants = {
  title: {
    classes:
      "text-4xl md:text-5xl font-extrabold tracking-tight text-base-content",
    tag: "h1",
  },
  heading: {
    classes: "text-2xl md:text-3xl font-bold text-base-content/90",
    tag: "h2",
  },
  subheading: {
    classes: "text-lg md:text-xl font-medium text-base-content/70",
    tag: "h3",
  },
  body: {
    classes: "text-base font-normal text-base-content/80",
    tag: "p",
  },
  caption: {
    classes: "text-xs font-light text-base-content/60",
    tag: "span",
  },
};

const Text = ({ variant = "body", className = "", children, ...props }) => {
  // Look up the layout rules based on the variant prop
  const config = textVariants[variant] || textVariants.body;
  const Tag = config.tag; // Get the appropriate HTML tag for the variant

  return (
    <Tag className={`${config.classes} ${className}`.trim()} {...props}>
      {children}
    </Tag>
  );
};

export default Text;
