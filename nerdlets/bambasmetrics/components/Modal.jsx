import React from "react";
import Button from "./Button";
import ChatBox from "./ChatBox";

const Modal = ({ item, onClose, title = "Component Chat", description }) => {
  const label = item?.id ?? item?.facet ?? "Selected item";

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-container" role="document">
        <div className="modal-header">
          <div>
            <h3 className="modal-title">{title}</h3>
            <div className="modal-sub">{description ?? `Context for: ${label}`}</div>
          </div>

          <div className="modal-actions">
            <Button type="close" onClick={onClose} aria-label="Close modal">
              ✕
            </Button>
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-left">
            <h4>Description</h4>
            <p className="desc">
              Here is the JSON context extracted from the component you clicked. The Chat below will
              include this object as context when asking the remote ChatGPT-backed service.
            </p>
            <div className="json-box">
              {item ? <pre>{JSON.stringify(item, null, 2)}</pre> : <em>No item selected.</em>}
            </div>
          </div>

          <div className="modal-right">
            <h4>Chat</h4>
            <ChatBox context={item} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
