import GamingImage from "../../assets/gaming.jpg";
import SoftwareImage from "../../assets/software.jpg";
import MusicImage from "../../assets/music.jpg";
import SportsImage from "../../assets/sports.jpg";
import TechnologyImage from "../../assets/technology.jpg";

function CategoryMenuItem({ categoryName, isSelected, onSelect }) {
  const handleClick = () => {
    onSelect(categoryName);
  };

  const isGaming = categoryName === "Gaming";
  const isSoftware = categoryName === "Software";
  const isMusic = categoryName === "Music";
  const isSports = categoryName === "Sports";
  const isTechnology = categoryName === "Technology";
  const hasBackground = isGaming || isSoftware || isMusic || isSports || isTechnology;

  const getBackgroundImage = () => {
    if (isGaming) return GamingImage;
    if (isSoftware) return SoftwareImage;
    if (isMusic) return MusicImage;
    if (isSports) return SportsImage;
    if (isTechnology) return TechnologyImage;
    return null;
  };

  const style = hasBackground
    ? {
        backgroundImage: `url(${getBackgroundImage()})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
      }
    : undefined;

  return (
    <button
      type="button"
      className={`category-item ${hasBackground ? "with-bg" : ""} ${isSelected ? "selected" : ""}`}
      onClick={handleClick}
      style={style}
    >
      {categoryName}
    </button>
  );
}

export default CategoryMenuItem;
