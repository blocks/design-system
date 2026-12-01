// A Server Component: uncontrolled, with named parts. The trigger opens it,
// the corner button and Escape close it.
import { Button, Modal, ModalBody, ModalContent, ModalHeader, ModalTrigger } from '@blocks/design-system'

export default function StationInfo() {
  return (
    <Modal>
      <ModalTrigger render={<Button type="button" variant="ghost" />}>About this station</ModalTrigger>
      <ModalContent>
        <ModalHeader>Mount Hood Test Site</ModalHeader>
        <ModalBody>Elevation 5,370 ft. Reporting hourly since 1980.</ModalBody>
      </ModalContent>
    </Modal>
  )
}
