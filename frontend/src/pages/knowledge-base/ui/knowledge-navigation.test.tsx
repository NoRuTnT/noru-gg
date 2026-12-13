import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "@/app/App";
import { useAppStore } from "@/entities/app/model/app-store";

beforeEach(() => {
  window.history.replaceState(null, "", "/about");
  useAppStore.setState({ activePrimaryTab: "about", activeKnowledgeBaseSection: null });
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

it.each([
  ["SSL 가시화", "SSL 가시화 (SSL Visibility)"],
  ["IPS", "IPS"],
  ["WAF", "WAF"],
  ["Secured VPN", "Secured VPN"],
])("opens the Knowledge Base article for %s from Cloud", (label, title) => {
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: label }));

  expect(window.location.pathname).toBe("/knowledge-base");
  expect(screen.getByRole("heading", { level: 1, name: title })).toBeInTheDocument();
  expect(screen.getByRole("complementary", { name: "공식 참고 자료" })).toBeInTheDocument();
});

it("links the full Kafka Connect name in both the Data stack and its description", () => {
  render(<App />);

  expect(screen.getAllByRole("button", { name: "Kafka Connect" })).toHaveLength(2);
  fireEvent.click(screen.getAllByRole("button", { name: "Kafka Connect" })[1]);

  expect(window.location.pathname).toBe("/knowledge-base");
  expect(screen.getByRole("heading", { level: 1, name: "Kafka Connect" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Apache Kafka Connect 사용자 가이드/ })).toBeInTheDocument();
});

it.each([
  ["vpn", "SCP-Network-VPN-"],
  ["backup", "Samsung-Cloud-PlatformStorage-"],
  ["terraform", "Samsung-Cloud-PlatformTerraform-"],
  ["kubernetes", "Samsung-Cloud-PlatformContainer-Kubernetes-"],
  ["vpc-peering", "VPC-Peering"],
  ["load-balancer", "Load-Balancer"],
])("shows the personal Velog exercise on the %s article", (articleId, expectedSlug) => {
  window.history.replaceState(null, "", "/knowledge-base");
  useAppStore.setState({ activePrimaryTab: "knowledge-base", activeKnowledgeBaseSection: articleId });
  render(<App />);

  const exercise = screen.getByRole("complementary", { name: "직접 구성한 실습" });
  const href = within(exercise).getByRole("link").getAttribute("href");

  expect(href).toMatch(/^https:\/\/velog\.io\/@moonabcd\//);
  expect(href).toContain(expectedSlug);
});
