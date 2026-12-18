/*
  CẤU HÌNH KHO PHẦN MỀM
  - owner: tên tài khoản GitHub.
  - repositories: các repository chứa GitHub Releases.
  - Mỗi repository có thể chứa nhiều phiên bản phát hành.
  - Thay "DD-Player" bằng đúng tên repository phát hành phần mềm của bạn.
*/
window.SOFTWARE_CONFIG = {
  owner: "dongdaychina",
  repositories: [
    {
      name: "DD Player",
      repo: "software-storage",
      category: "windows",
      description: "Trình phát IPTV dành cho Windows.",
      icon: "▶"
    }
  ],
  showPrereleases: false,
  maxReleasesPerApp: 10
};
