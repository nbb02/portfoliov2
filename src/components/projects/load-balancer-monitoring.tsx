import {
  FiActivity,
  FiBarChart2,
  FiLayers,
  FiLock,
  FiRadio,
  FiServer,
} from "react-icons/fi"
import ProjectOverview from "./ProjectOverview"

export default function LoadBalancerMonitoring() {
  return (
    <ProjectOverview
      kicker="Local infrastructure lab · 2026"
      title="Load Balancer + Observability"
      intro="A self-contained, containerized lab with NGINX load balancing, JWT-protected APIs, Socket.IO realtime messaging, and a full observability stack."
      icon={FiServer}
      stack={[
        "NGINX",
        "Node.js",
        "Express",
        "Docker",
        "Prometheus",
        "Grafana",
        "Loki",
        "PostgreSQL",
        "Redis",
      ]}
      tags={[
        "Local lab",
        "Multiple servers",
        "Monitoring",
        "Docker",
        "NGINX",
        "Socket.IO",
        "JWT",
      ]}
      meta={[
        { label: "Role", value: "Backend Engineer" },
        { label: "Timeline", value: "2026" },
        {
          label: "Context",
          value: "Local lab · self-directed",
        },
      ]}
      brief={{
        what: {
          title: "A lab that behaves like production.",
          points: [
            "Routing: NGINX routes across three stateless Express backends with per-instance response headers.",
            "Realtime: Socket.IO with a Redis adapter keeps events consistent across replicas.",
            "Failure modes: toggle instance failures and watch traffic recover.",
          ],
        },
        how: {
          title: "Built to lose an instance.",
          points: [
            "Three stateless replicas make an instance loss boring.",
            "Docker services externalize configuration and keep data in volumes, backed by PostgreSQL and Redis.",
            "Metrics and logs are wired before failures are simulated.",
          ],
        },
      }}
      features={[
        {
          title: "Load balancing",
          text: "NGINX routes traffic across three stateless Express replicas; per-instance response headers show which backend served the request.",
          icon: FiServer,
        },
        {
          title: "Realtime across replicas",
          text: "Socket.IO carries events across instances through a shared Redis adapter.",
          icon: FiRadio,
        },
        {
          title: "JWT-protected API",
          text: "JWT authentication protects API endpoints and the authentication flow.",
          icon: FiLock,
        },
        {
          title: "Failure simulation",
          text: "Toggle instance failures deliberately and watch traffic recover.",
          icon: FiActivity,
        },
        {
          title: "Metrics & logs",
          text: "Structured logs and app/HTTP metrics feed Prometheus, Grafana, Loki, and Promtail for troubleshooting.",
          icon: FiBarChart2,
        },
        {
          title: "Dockerized lab",
          text: "Externalized configuration and persistent volumes back PostgreSQL and Redis alongside cAdvisor, Redis Exporter, Node Exporter, and HTTP statistics.",
          icon: FiLayers,
        },
      ]}
      preview={{
        src: "/assets/projects/load-balancer-monitoring/Load Balancer Visualizer.webp",
        alt: "Load balancer visualizer showing traffic across backend instances",
        width: 1800,
        height: 1020,
      }}
      gallery={[
        {
          src: "/assets/projects/load-balancer-monitoring/Load Balancer Visualizer.webp",
          alt: "Load balancer distribution",
        },
        {
          src: "/assets/projects/load-balancer-monitoring/HTTP Monitoring.webp",
          alt: "HTTP monitoring dashboard",
        },
        {
          src: "/assets/projects/load-balancer-monitoring/Docker Monitoring.webp",
          alt: "Docker monitoring",
        },
        {
          src: "/assets/projects/load-balancer-monitoring/Postgresql Exporter.webp",
          alt: "PostgreSQL metrics",
        },
        {
          src: "/assets/projects/load-balancer-monitoring/Redis Exporter.webp",
          alt: "Redis metrics",
        },
        {
          src: "/assets/projects/load-balancer-monitoring/Node Exporter.webp",
          alt: "Node metrics",
        },
      ]}
      notes={[
        {
          label: "Replicas",
          text: "Three stateless instances sit behind NGINX; response headers expose which one served the request.",
          icon: FiServer,
        },
        {
          label: "Realtime",
          text: "A shared Redis adapter carries Socket.IO events across replicas.",
          icon: FiRadio,
        },
        {
          label: "Observability",
          text: "Prometheus, Grafana, Loki, Promtail, cAdvisor, Redis Exporter, Node Exporter, and HTTP statistics cover the stack.",
          icon: FiActivity,
        },
      ]}
      nextHref="/projects/finance"
      nextLabel="Next: Finance PWA"
    />
  )
}
