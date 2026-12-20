import * as THREE from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'

const VIEWER_HEIGHT = 320   

const VIEW_DIRECTIONS = {
    front: [0, 0.35, 1],
    back: [0, 0.35, -1],
    left: [-1, 0.35, 0],
    right: [1, 0.35, 0],
}

export class ModelViewerComponent {
    constructor(parent) {
        this.parent = parent
        this.animate = this.animate.bind(this)   
    }

    get canvasBox() {
        return document.getElementById('model-canvas-box')
    }

    getHTML() {
        return (
            `
                <div class="card photo-card mb-3" style="max-width: 800px;">
                    <div class="card-body">
                        <h5 class="card-title">3D-модель фотокамеры</h5>
                        <div id="model-canvas-box" style="height: ${VIEWER_HEIGHT}px; position: relative;">
                            <div id="model-status" class="position-absolute top-50 start-50 translate-middle">Загрузка модели...</div>
                        </div>
                        <p class="text-muted small mt-2 mb-2">Вращайте модель мышью, колесо мыши меняет масштаб.</p>
                        <div class="d-flex flex-wrap gap-3">
                            <div class="btn-group" role="group" aria-label="Ракурс">
                                <button type="button" class="btn btn-outline-primary" data-view="front">Спереди</button>
                                <button type="button" class="btn btn-outline-primary" data-view="back">Сзади</button>
                                <button type="button" class="btn btn-outline-primary" data-view="left">Слева</button>
                                <button type="button" class="btn btn-outline-primary" data-view="right">Справа</button>
                            </div>
                            <div class="btn-group" role="group" aria-label="Масштаб и вращение">
                                <button type="button" class="btn btn-outline-primary" id="zoom-out-button">−</button>
                                <button type="button" class="btn btn-outline-primary" id="zoom-in-button">+</button>
                                <button type="button" class="btn btn-outline-primary active" id="rotate-button">⟳ Вращение</button>
                            </div>
                        </div>
                    </div>
                </div>
            `
        )
    }

    initScene() {
        const box = this.canvasBox
        const width = box.clientWidth

        this.scene = new THREE.Scene()

        this.camera = new THREE.PerspectiveCamera(45, width / VIEWER_HEIGHT, 0.1, 100)
        this.camera.position.set(0, 1.2, 4)

        this.renderer = new THREE.WebGLRenderer({antialias: true})
        this.renderer.setPixelRatio(window.devicePixelRatio)
        this.renderer.setSize(width, VIEWER_HEIGHT)
        this.renderer.setClearColor(0xcfeeff)   
        box.appendChild(this.renderer.domElement)

        this.scene.add(new THREE.AmbientLight(0xffffff, 1.2))
        const sun = new THREE.DirectionalLight(0xffffff, 2.5)
        sun.position.set(3, 5, 4)
        this.scene.add(sun)

        this.controls = new OrbitControls(this.camera, this.renderer.domElement)
        this.controls.enableDamping = true     
        this.controls.autoRotate = true        
        this.controls.autoRotateSpeed = 2
        this.controls.minDistance = 2          
        this.controls.maxDistance = 10

        this.onResize = () => {
            if (!box.isConnected) {
                window.removeEventListener('resize', this.onResize)
                return
            }
            const newWidth = box.clientWidth
            this.camera.aspect = newWidth / VIEWER_HEIGHT
            this.camera.updateProjectionMatrix()
            this.renderer.setSize(newWidth, VIEWER_HEIGHT)
        }
        window.addEventListener('resize', this.onResize)
    }

    loadModel(modelUrl) {
        const statusElement = document.getElementById('model-status')
        const loader = new GLTFLoader()

        loader.load(
            modelUrl,
            (gltf) => {
                const model = gltf.scene

                const boundingBox = new THREE.Box3().setFromObject(model)
                const size = boundingBox.getSize(new THREE.Vector3())
                const center = boundingBox.getCenter(new THREE.Vector3())

                model.position.sub(center)
                const pivot = new THREE.Group()
                pivot.add(model)
                const scale = 2 / Math.max(size.x, size.y, size.z)
                pivot.scale.setScalar(scale)
                this.scene.add(pivot)

                const floor = new THREE.Mesh(
                    new THREE.CircleGeometry(1.8, 48),
                    new THREE.MeshStandardMaterial({color: 0xf5ee3a})
                )
                floor.rotation.x = -Math.PI / 2
                floor.position.y = -(size.y * scale) / 2
                this.scene.add(floor)

                statusElement?.remove()
            },
            undefined,
            (error) => {
                console.error('Ошибка загрузки модели:', error)
                if (statusElement) {
                    statusElement.textContent = 'Не удалось загрузить модель. Проверьте, что файл ' + modelUrl + ' существует.'
                }
            }
        )
    }

    setView(viewName) {
        const [x, y, z] = VIEW_DIRECTIONS[viewName]
        const distance = this.camera.position.length()
        this.camera.position.set(x, y, z).normalize().multiplyScalar(distance)
        this.controls.update()
    }

    zoom(factor) {
        this.camera.position.multiplyScalar(factor)
        this.controls.update()
    }

    setAutoRotate(isOn) {
        this.controls.autoRotate = isOn
        document.getElementById('rotate-button').classList.toggle('active', isOn)
    }

    addListeners() {
        document.querySelectorAll('[data-view]').forEach((button) => {
            button.addEventListener('click', () => {
                this.setAutoRotate(false)   
                this.setView(button.dataset.view)
            })
        })
        document.getElementById('zoom-in-button').addEventListener('click', () => this.zoom(0.8))
        document.getElementById('zoom-out-button').addEventListener('click', () => this.zoom(1.25))
        document.getElementById('rotate-button').addEventListener('click', () => this.setAutoRotate(!this.controls.autoRotate))
    }

    animate() {
        if (!this.renderer.domElement.isConnected) {
            this.renderer.dispose()
            return
        }
        this.controls.update()
        this.renderer.render(this.scene, this.camera)
        requestAnimationFrame(this.animate)
    }

    render(modelUrl) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML())
        this.initScene()
        this.addListeners()
        this.loadModel(modelUrl)
        this.animate()
    }
}
