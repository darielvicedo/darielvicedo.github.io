const date = new Date();

document.querySelector<HTMLElement>("#app-footer")!.innerHTML = /*html*/ `
<div class="container-fluid">
    <div class="row bg-verydark">
        <div class="col-12 py-2 px-4 text-end">
            Desarrollado con <i class="bi bi-heart-fill text-danger"></i>
            en Matanzas 🇨🇺 y hospedado gratuitamente en GitHub Pages.
        </div>
    </div>
    <div class="row p-3">
        <div class="col-12 col-md-3 border-end border-dark py-2 px-3">
            <ul class="list-unstyled m-0">
                <li>Navegación</li>
                <ul class="list-unstyled m-0 ms-2">
                    <li>
                        <a href="/" class="link-dark link-underline link-underline-opacity-0">
                            Inicio
                        </a>
                    </li>
                    <li>
                        <a href="/senderos/" class="link-dark link-underline link-underline-opacity-0">
                            Senderos
                        </a>
                    </li>
                    <li>
                        <a href="/eventos/" class="link-dark link-underline link-underline-opacity-0">
                            Eventos
                        </a>
                    </li>
                    <li>
                        <a href="/blog/" class="link-dark link-underline link-underline-opacity-0">
                            Blog
                        </a>
                    </li>
                </ul>
            </ul>
        </div>
        <div class="col-12 col-md-3 border-end border-dark p-2"></div>
        <div class="col-12 col-md-3 border-end p-2 border-dark"></div>
        <div class="col-12 col-md-3 py-2 px-3">
            <ul class="list-unstyled m-0">
                <li>Dariel Vicedo (c) ${date.getFullYear()}</li>
                <li class="mb-2">
                    <a href="mailto:darielvicedo@gmail.com" class="link-dark">
                        darielvicedo@gmail.com
                    </a>
                </li>
                <li>
                    <i class="bi bi-facebook"></i>
                    <a
                        href="https://www.facebook.com/elmatanceroerrante"
                        class="link-dark link-underline link-underline-opacity-0"
                        target="_blank"
                    >
                        El Matancero Errante
                    </a>
                </li>
                <li>
                    <i class="bi bi-instagram"></i>
                    <a
                        href="https://www.instagram.com/minimalista_cubano/"
                        class="link-dark link-underline link-underline-opacity-0"
                        target="_blank"
                    >
                        minimalista_cubano
                    </a>
                </li>
                <li>
                    <i class="bi bi-linkedin"></i>
                    <a
                        href="https://www.linkedin.com/in/darielvicedo/"
                        class="link-dark link-underline link-underline-opacity-0"
                        target="_blank"
                    >
                        Dariel Vicedo
                    </a>
                </li>
                <li>
                    <i class="bi bi-github"></i>
                    <a
                        href="https://github.com/darielvicedo"
                        class="link-dark link-underline link-underline-opacity-0"
                        target="_blank"
                    >
                        Dariel Vicedo
                    </a>
                </li>
            </ul>
        </div>
    </div>
</div>
`;
