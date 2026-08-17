export async function loadComponent(id, patch) {
    const element = document.getElementById(id);

    if (!element) {
        return;
    }

    const response = await fetch(patch);

    if (!response.ok) {
        throw new Error(`Failed to load component: ${path}`);
    }

    const html = await response.text();

    element.innerHTML = html;
}