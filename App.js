import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./App.css";
function App() {
  const [profile, setProfile] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const cache = useRef({});
  // GitHub account used to retrieve the profile photo and repositories
  const githubUsername = "Abrahaley21";
  // Your personal information
  const fullName = "Abrahaley Tewele";
  const displayUsername = "Abrahaley_Tewele";
  const location = "Eindhoven, Netherlands";
  const email = "abrahaleytewelee35@gmail.com";
  const getGitHubUser = async () => {
    if (cache.current[githubUsername]) {
      setProfile(cache.current[githubUsername].profile);
      setRepositories(cache.current[githubUsername].repositories);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError("");
      const profileResponse = await axios.get(
        `https://api.github.com/users/${githubUsername}`
      );
      const reposResponse = await axios.get(
        `https://api.github.com/users/${githubUsername}/repos`,
        {
          params: {
            sort: "created",
            direction: "desc",
            per_page: 100
          }
        }
      );
      const profileData = profileResponse.data;
      const repositoryData = reposResponse.data;
      cache.current[githubUsername] = {
        profile: profileData,
        repositories: repositoryData
      };
      setProfile(profileData);
      setRepositories(repositoryData);
    } catch (error) {
      console.error("GitHub API Error:", error);
      setError("Unable to load GitHub profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getGitHubUser();
  }, []);
  if (loading) {
    return React.createElement(
      "div",
      { className: "container" },
      React.createElement("h2", null, "Loading profile...")
    );
  }
  if (error) {
    return React.createElement(
      "div",
      { className: "container" },
      React.createElement("p", null, error)
    );
  }
  if (!profile) {
    return React.createElement(
      "div",
      { className: "container" },
      React.createElement("p", null, "Profile not found.")
    );
  }
  return React.createElement(
    "div",
    { className: "container" },
    // Profile Section
    React.createElement(
      "div",
      { className: "profile-section" },
      // Profile Photo
      React.createElement(
        "div",
        { className: "profile-left" },
        React.createElement("img", {
          src: profile.avatar_url,
          alt: fullName,
          className: "avatar"
        })
      ),
      // Personal Information
      React.createElement(
        "div",
        { className: "profile-right" },
        React.createElement(
          "h1",
          null,
          "GitHub Profile"
        ),
        React.createElement(
          "h2",
          null,
          "Fullname: " + fullName
        ),
        React.createElement(
          "p",
          null,
          "Username: " + displayUsername
        ),
        React.createElement(
          "p",
          null,
          "Location: " + location
        ),
        React.createElement(
          "p",
          null,
          "Email Address: " + email
        ),
        React.createElement(
          "p",
          null,
          "Public Repositories: " + profile.public_repos
        ),
        React.createElement(
          "a",
          {
            href: profile.html_url,
            target: "_blank",
            rel: "noreferrer"
          },
          "View GitHub Profile"
        )
      )
    ),
    // Repository Section
    React.createElement(
      "div",
      { className: "repository-section" },
      React.createElement(
        "h2",
        null,
        "My GitHub Repositories"
      ),
      React.createElement(
        "table",
        { className: "repo-table" },
        React.createElement(
          "thead",
          null,
          React.createElement(
            "tr",
            null,
            React.createElement("th", null, "No."),
            React.createElement("th", null, "Repository Name"),
            React.createElement("th", null, "Description"),
            React.createElement("th", null, "Language"),
            React.createElement("th", null, "Created Date"),
            React.createElement("th", null, "Action")
          )
        ),
        React.createElement(
          "tbody",
          null,
          ...repositories.map((repo, index) =>
            React.createElement(
              "tr",
              { key: repo.id },
              React.createElement("td", null, index + 1),
              React.createElement("td", null, repo.name),
              React.createElement(
                "td",
                null,
                repo.description || "No description"
              ),
              React.createElement(
                "td",
                null,
                repo.language || "Not specified"
              ),
              React.createElement(
                "td",
                null,
                new Date(repo.created_at).toLocaleDateString()
              ),
              React.createElement(
                "td",
                null,
                React.createElement(
                  "a",
                  {
                    href: repo.html_url,
                    target: "_blank",
                    rel: "noreferrer"
                  },
                  "View Repository"
                )
              )
            )
          )
        )
      )
    )
  );
}
export default App;
