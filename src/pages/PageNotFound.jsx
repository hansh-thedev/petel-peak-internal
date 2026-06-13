import Text from "../ui/Text";

export default function PageNotFound() {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="flex flex-col items-center gap-4">
        <Text variant="heading">404 - Page Not Found</Text>
        <button className="btn btn-lg btn-ghost">&larr; Go back</button>
      </div>
    </div>
  );
}
