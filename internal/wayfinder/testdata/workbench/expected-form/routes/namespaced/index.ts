import myPackage from './my-package'

const namespaced = {
    myPackage: Object.assign(myPackage, myPackage),
}

export default namespaced